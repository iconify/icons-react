import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/h-ponhqnq.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/v/v3n0ubbdg.css';
import '../../css/g/gz34swbie.css';
import '../../css/b/bz_nocbbb.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="h-ponhqnq secondary"/><g class="dt0cm9dhy primary"><path class="v3n0ubbdg"/><path class="gz34swbie"/><path class="bz_nocbbb"/></g>`,
		"fallback": "iconaut:print-landscape-short-duo",
	});
}

export default Component;
