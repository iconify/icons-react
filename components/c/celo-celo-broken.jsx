import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/a/ay8borb3r.css';
import '../../css/b/b2zsexb8q.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="ay8borb3r"/><path class="b2zsexb8q"/></g>`,
		"fallback": "fmicon:celo-celo-broken",
	});
}

export default Component;
