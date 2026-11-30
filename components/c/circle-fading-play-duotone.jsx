import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/b/bp40q4rof.css';
import '../../css/c/czes8vbll.css';
import '../../css/r/rcxi06sjd.css';
import '../../css/i/ipigf65nl.css';
import '../../css/b/buti4kzbs.css';
import '../../css/l/lqrnvd9re.css';
import '../../css/b/br7wcdbyy.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><rect class="bp40q4rof"/><path class="czes8vbll"/><path class="rcxi06sjd"/><path class="ipigf65nl"/><path class="buti4kzbs"/><path class="lqrnvd9re"/><path class="br7wcdbyy"/></g>`,
		"fallback": "kineticons:circle-fading-play-duotone",
	});
}

export default Component;
