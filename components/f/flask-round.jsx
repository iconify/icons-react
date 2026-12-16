import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/d2kvgvbvc.css';
import '../../css/x/xnks3zbqb.css';
import '../../css/n/nhouwzbfr.css';
import '../../css/d/dm50otb3n.css';
import '../../css/y/y3pdyjb1w.css';
import '../../css/i/ixpf3vu_h.css';
import '../../css/r/r9i0v2bbo.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="d2kvgvbvc"><path class="wm-shadow xnks3zbqb"/><path class="nhouwzbfr"/><path class="dm50otb3n"/><path class="y3pdyjb1w"/><path class="ixpf3vu_h"/><path class="r9i0v2bbo"/></g>`,
		"fallback": "withicons-retro:flask-round",
	});
}

export default Component;
