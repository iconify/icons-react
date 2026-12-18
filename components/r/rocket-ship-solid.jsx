import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/b/biu570bmk.css';
import '../../css/q/qu3kj28zf.css';
import '../../css/y/yyax_gd7w.css';
import '../../css/v/v4zcpycnl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="biu570bmk"/><path class="qu3kj28zf"/><path class="yyax_gd7w"/><path class="v4zcpycnl"/>`,
		"fallback": "pikaicons:rocket-ship-solid",
	});
}

export default Component;
