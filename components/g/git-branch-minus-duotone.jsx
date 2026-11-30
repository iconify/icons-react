import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/i/ioeul3y3v.css';
import '../../css/o/ogac021hk.css';
import '../../css/c/cz86owbqn.css';
import '../../css/e/er5zrh0nz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="ioeul3y3v"/><path class="ogac021hk"/><path class="cz86owbqn"/><path class="er5zrh0nz"/></g>`,
		"fallback": "kineticons:git-branch-minus-duotone",
	});
}

export default Component;
