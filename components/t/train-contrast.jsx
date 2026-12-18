import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/w/we-7g7bip.css';
import '../../css/w/wklr2utvg.css';
import '../../css/z/z18g1ukwh.css';
import '../../css/f/f_i_85b3x.css';
import '../../css/o/o8jihwb_j.css';
import '../../css/h/hdg8c-b6t.css';
import '../../css/w/wra91gbzl.css';
import '../../css/r/risia4bxl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="we-7g7bip"/><path class="wklr2utvg"/><path class="z18g1ukwh"/><path class="f_i_85b3x"/><path class="o8jihwb_j"/><path class="hdg8c-b6t"/><path class="wra91gbzl"/><path class="risia4bxl"/>`,
		"fallback": "pikaicons:train-contrast",
	});
}

export default Component;
