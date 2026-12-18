import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gq-upjbfn.css';
import '../../css/p/pxqqmppou.css';
import '../../css/z/zes9defrp.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><rect class="gq-upjbfn"/><rect class="pxqqmppou"/><rect class="zes9defrp"/></g>`,
		"fallback": "nodo:layout-panel-top",
	});
}

export default Component;
