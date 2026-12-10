import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hfkukpbkv.css';
import '../../css/m/miluw1llo.css';
import '../../css/w/w5y6ijbwq.css';
import '../../css/x/x86z_gs3k.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hfkukpbkv"/><path class="miluw1llo"/><path class="w5y6ijbwq"/><path class="x86z_gs3k"/>`,
		"fallback": "devicon:nomi-wordmark",
	});
}

export default Component;
