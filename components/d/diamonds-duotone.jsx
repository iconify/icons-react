import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/j/juun-ro-h.css';
import '../../css/g/gec1o3bcv.css';
import '../../css/n/nodu-zbkv.css';
import '../../css/d/dcqt_92gi.css';
import '../../css/u/uwhalab2g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><g class="juun-ro-h"><path class="gec1o3bcv"/><path class="nodu-zbkv"/></g><path class="dcqt_92gi"/><path class="uwhalab2g"/></g>`,
		"fallback": "fmicon:diamonds-duotone",
	});
}

export default Component;
