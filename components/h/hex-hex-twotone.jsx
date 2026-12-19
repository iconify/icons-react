import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/q/qaithbb4e.css';
import '../../css/q/q4bm6tbpa.css';
import '../../css/x/xd6j01b0w.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="qaithbb4e"/><path class="q4bm6tbpa"/><path class="xd6j01b0w"/></g>`,
		"fallback": "fmicon:hex-hex-twotone",
	});
}

export default Component;
