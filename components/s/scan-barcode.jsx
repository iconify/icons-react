import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/x/xqp792g_k.css';
import '../../css/u/u1avwvb8p.css';
import '../../css/h/hlx51kbrx.css';
import '../../css/c/cssjdwkfo.css';
import '../../css/f/ff9fpnb1f.css';
import '../../css/l/ldmvjobea.css';
import '../../css/q/q8k3misns.css';
import '../../css/l/luh24dwuy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="xqp792g_k"/><path class="u1avwvb8p"/><path class="hlx51kbrx"/><path class="cssjdwkfo"/><path class="ff9fpnb1f"/><path class="ldmvjobea"/><path class="q8k3misns"/><path class="luh24dwuy"/></g>`,
		"fallback": "matita:scan-barcode",
	});
}

export default Component;
