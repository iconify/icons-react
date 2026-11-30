import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/f/fc5dx3bod.css';
import '../../css/z/z1_2f3d9v.css';
import '../../css/c/cz86owbqn.css';
import '../../css/m/m-cq36plb.css';
import '../../css/r/rrzohjbez.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="fc5dx3bod"/><path class="z1_2f3d9v"/><path class="cz86owbqn"/><path class="m-cq36plb"/><path class="rrzohjbez"/></g>`,
		"fallback": "kineticons:git-fork-duotone",
	});
}

export default Component;
