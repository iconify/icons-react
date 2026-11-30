import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/p/pdo79ywte.css';
import '../../css/l/l90mb-h1j.css';
import '../../css/q/qt9tfu2rl.css';
import '../../css/y/yylsqbcwy.css';
import '../../css/r/rwf3yiszq.css';
import '../../css/t/ts5lygb3v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="pdo79ywte"/><path class="l90mb-h1j"/><path class="qt9tfu2rl"/><path class="yylsqbcwy"/><path class="rwf3yiszq"/><path class="ts5lygb3v"/></g>`,
		"fallback": "kineticons:webhook-duotone",
	});
}

export default Component;
