import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/s/sv7ay2bxn.css';
import '../../css/a/a8a_hjb6r.css';
import '../../css/c/c7haunbew.css';
import '../../css/a/antffvb_f.css';
import '../../css/l/lm2v9y-tf.css';
import '../../css/l/l_me7yomh.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="sv7ay2bxn"><path class="a8a_hjb6r wm-shadow"/><path class="c7haunbew wm-shadow"/><path class="antffvb_f"/><path class="lm2v9y-tf"/><path class="l_me7yomh"/></g>`,
		"fallback": "withicons-brutal:martini",
	});
}

export default Component;
