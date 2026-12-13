import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/l/lkhhwtbyx.css';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/yet_0lbjy.css';
import '../../css/j/jr_uv_b2o.css';
import '../../css/f/fr9t_sbot.css';
import '../../css/h/hn167e66e.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="lkhhwtbyx secondary"/><g class="dt0cm9dhy primary"><path class="yet_0lbjy"/><path class="jr_uv_b2o"/><path class="fr9t_sbot"/><path class="hn167e66e"/></g>`,
		"fallback": "iconaut:perplexity-duo",
	});
}

export default Component;
