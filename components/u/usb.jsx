import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/g/gqkptpb9m.css';
import '../../css/y/y1e6vtowq.css';
import '../../css/u/ubzzsublg.css';
import '../../css/d/dof085bau.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="gqkptpb9m"/><path class="y1e6vtowq"/><path class="ubzzsublg"/><path class="dof085bau"/></g>`,
		"fallback": "biskit:usb",
	});
}

export default Component;
