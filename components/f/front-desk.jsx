import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/s/s29o7hemi.css';
import '../../css/a/aoe6evbes.css';
import '../../css/r/rs7vchbat.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><line x1="2.75" x2="21.25" y1="13" y2="13"/><path class="s29o7hemi"/><circle class="aoe6evbes"/><path class="rs7vchbat"/><line x1="6" x2="6" y1="11" y2="9.5"/></g>`,
		"fallback": "nodo:front-desk",
	});
}

export default Component;
