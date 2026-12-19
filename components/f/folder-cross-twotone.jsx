import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/q/q6jngzbaq.css';
import '../../css/o/opjrcqmts.css';
import '../../css/s/sat-x9bzw.css';
import '../../css/u/uyv-hbc2f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><g class="q6jngzbaq"><path class="opjrcqmts"/><path class="sat-x9bzw"/></g><path class="uyv-hbc2f"/></g>`,
		"fallback": "fmicon:folder-cross-twotone",
	});
}

export default Component;
