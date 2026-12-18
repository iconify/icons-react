import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m4l-9ybuj.css';
import '../../css/a/adi-zzbdb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="m4l-9ybuj"/><path class="adi-zzbdb"/><line x1="12" x2="12" y1="11" y2="17.5"/><line x1="9" x2="15" y1="12.25" y2="12.25"/><line x1="9" x2="15" y1="15.5" y2="15.5"/></g>`,
		"fallback": "nodo:coin-yen",
	});
}

export default Component;
