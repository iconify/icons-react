import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/inznvsb8a.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/k/kpkzcsb4i.css';
import '../../css/n/nj52yfbgc.css';
import '../../css/n/nhpu_pbli.css';
import '../../css/c/c6qjasbif.css';
import '../../css/t/tamytvbjx.css';
import '../../css/t/tuo5uj22q.css';
import '../../css/l/l5qsy8bcp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="inznvsb8a secondary"/><g class="dt0cm9dhy primary"><path class="kpkzcsb4i"/><path class="nj52yfbgc"/><path class="nhpu_pbli"/><path class="c6qjasbif"/><path class="tamytvbjx"/><path class="tuo5uj22q"/><path class="l5qsy8bcp"/></g>`,
		"fallback": "iconaut:huggingface-duo",
	});
}

export default Component;
