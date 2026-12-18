import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/r/r74nz77gr.css';
import '../../css/k/ku38ttbry.css';
import '../../css/v/vv2qjhbkv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="r74nz77gr"/><line x1="4" x2="20" y1="8.25" y2="8.25"/><line x1="7.5" x2="10" y1="5.5" y2="5.5"/><circle class="ku38ttbry"/><line x1="9" x2="15" y1="11.25" y2="11.25"/><path class="vv2qjhbkv"/></g>`,
		"fallback": "nodo:dishwasher",
	});
}

export default Component;
