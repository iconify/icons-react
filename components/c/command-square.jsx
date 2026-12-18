import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/j/jx0p4fbya.css';
import '../../css/c/c8bzhqbeh.css';
import '../../css/r/ru-gnmblw.css';
import '../../css/v/vvu6mx0ic.css';
import '../../css/u/uqjnnrbjg.css';
import '../../css/n/n1je5tbgn.css';
import '../../css/s/sul8xtbfm.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="jx0p4fbya"><path class="c8bzhqbeh"/><path class="ru-gnmblw"/><path class="vvu6mx0ic"/><path class="uqjnnrbjg"/><path class="n1je5tbgn"/><path class="sul8xtbfm"/></g>`,
		"fallback": "biskit:command-square",
	});
}

export default Component;
