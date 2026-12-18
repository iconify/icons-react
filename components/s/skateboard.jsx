import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/e/ez73racxa.css';
import '../../css/l/lzix2xxbz.css';
import '../../css/f/fwh7jejjh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="ez73racxa"/><circle class="lzix2xxbz"/><circle class="fwh7jejjh"/></g>`,
		"fallback": "nodo:skateboard",
	});
}

export default Component;
