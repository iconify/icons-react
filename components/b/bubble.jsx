import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/in1dviszv.css';
import '../../css/f/fpapavbux.css';
import '../../css/w/wu7dedb4e.css';
import '../../css/c/c3tqaacjq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="in1dviszv"><path class="fpapavbux"/><path class="wu7dedb4e"/><path class="c3tqaacjq"/></g>`,
		"fallback": "fmicon:bubble",
	});
}

export default Component;
