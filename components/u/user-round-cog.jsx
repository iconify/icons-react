import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/l/l60hrnbky.css';
import '../../css/r/rzcskettu.css';
import '../../css/p/przkpgbev.css';
import '../../css/r/r1rybqp6g.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="l60hrnbky"/><path class="rzcskettu"/><path class="przkpgbev"/><path class="r1rybqp6g"/></g>`,
		"fallback": "kubai-line:user-round-cog",
	});
}

export default Component;
