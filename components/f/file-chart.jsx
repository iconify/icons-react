import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/c/cuyn6tgcc.css';
import '../../css/y/yqhzndb8n.css';
import '../../css/x/xii23xg-t.css';
import '../../css/q/qc26u7tyk.css';
import '../../css/t/trapf-c0r.css';

const viewBox = {"width":16,"height":16};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="cuyn6tgcc"><path class="yqhzndb8n"/><path class="xii23xg-t"/><path class="qc26u7tyk"/><path class="trapf-c0r"/></g>`,
		"fallback": "kubai-duotone:file-chart",
	});
}

export default Component;
