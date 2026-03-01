from fastapi import FastAPI, Form
from fastapi.middleware.cors import CORSMiddleware
import json
from collections import defaultdict, deque

app = FastAPI()

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], 
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get('/')
def read_root():
    return {'Ping': 'Pong'}

@app.post('/pipelines/parse')
async def parse_pipeline(pipeline: str = Form(...)):
    parsed = json.loads(pipeline)
    nodes = parsed.get('nodes', [])
    edges = parsed.get('edges', [])
    
    adj = defaultdict(list)
    indegree = {n['id']: 0 for n in nodes}
    
    for edge in edges:
        src, tgt = edge['source'], edge['target']
        adj[src].append(tgt)
        indegree[tgt] = indegree.get(tgt, 0) + 1
            
    q = deque([n for n, d in indegree.items() if d == 0])
    processed = 0
    
    while q:
        curr = q.popleft()
        processed += 1
        for neighbor in adj[curr]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:
                q.append(neighbor)
                
    is_dag = processed == len(nodes)

    return {
        'num_nodes': len(nodes), 
        'num_edges': len(edges), 
        'is_dag': is_dag
    }