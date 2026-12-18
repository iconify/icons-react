import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/d/d82j433ee.css';
import '../../css/h/hp3tm4bxv.css';
import '../../css/f/f13673oiz.css';
import '../../css/f/fht18-kju.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="d82j433ee"/><path class="hp3tm4bxv"/><line x1="9.25" x2="13.5" y1="14" y2="16.5"/><circle class="f13673oiz"/><path class="fht18-kju"/></g>`,
		"fallback": "nodo:mentor",
	});
}

export default Component;
