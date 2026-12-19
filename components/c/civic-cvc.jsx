import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/l/lj4rglcgh.css';
import '../../css/a/arc45mb2n.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="lj4rglcgh"/><path class="arc45mb2n"/></g>`,
		"fallback": "fmicon:civic-cvc",
	});
}

export default Component;
