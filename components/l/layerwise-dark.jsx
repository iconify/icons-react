import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/m/mnfy7fwch.css';
import '../../css/x/x1oqdw3ab.css';
import '../../css/j/js5xgbc4e.css';
import '../../css/s/stui2mbih.css';
import '../../css/v/vc--wpv5i.css';

const viewBox = {"width":2000,"height":1986};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="mnfy7fwch"/><rect fill="url(#SVGibSqtekN)" transform="matrix(1 0 0 -1 380.932 1618.59)" class="x1oqdw3ab"/><rect fill="url(#SVGRTVdAekv)" transform="matrix(0 1 1 0 380.932 0)" class="js5xgbc4e"/><defs><linearGradient id="SVGibSqtekN" x1="737.91" x2="737.91" y1="809.263" y2="326.273" gradientUnits="userSpaceOnUse"><stop class="stui2mbih"/><stop offset="1" class="vc--wpv5i"/></linearGradient><linearGradient id="SVGRTVdAekv" x1="737.664" x2="737.664" y1="809.533" y2="326.382" gradientUnits="userSpaceOnUse"><stop class="stui2mbih"/><stop offset="1" class="vc--wpv5i"/></linearGradient></defs></g>`,
		"fallback": "thesvg-color:layerwise-dark",
	});
}

export default Component;
