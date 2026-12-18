import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/y/ywfc_z2mj.css';
import '../../css/n/nrza8efxi.css';
import '../../css/p/pbflgnbzv.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><circle class="ywfc_z2mj"/><circle class="nrza8efxi"/><circle class="pbflgnbzv"/><line x1="8.2" x2="15.8" y1="10.8" y2="6.7"/><line x1="8.2" x2="15.8" y1="13.2" y2="17.3"/></g>`,
		"fallback": "nodo:share",
	});
}

export default Component;
