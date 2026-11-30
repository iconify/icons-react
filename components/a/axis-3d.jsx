import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/w/wmxk6djca.css';
import '../../css/x/xj3zrsb3d.css';
import '../../css/u/u20-qcc1r.css';
import '../../css/n/n7ctjcc7g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="wmxk6djca"/><path class="xj3zrsb3d"/><path class="u20-qcc1r"/><path class="n7ctjcc7g"/></g>`,
		"fallback": "kubai-line:axis-3d",
	});
}

export default Component;
