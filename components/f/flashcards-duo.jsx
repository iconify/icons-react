import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/m/m2jj2obwk.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/f/frdq3sb8y.css';
import '../../css/i/imhh76q3v.css';
import '../../css/p/pazdbmqqv.css';
import '../../css/x/xcpqh8s7f.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="m2jj2obwk secondary"/><g class="dt0cm9dhy primary"><path class="frdq3sb8y"/><path class="imhh76q3v"/><path class="pazdbmqqv"/><path class="xcpqh8s7f"/></g>`,
		"fallback": "iconaut:flashcards-duo",
	});
}

export default Component;
