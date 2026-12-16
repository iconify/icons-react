import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/ix2s5bczc.css';
import '../../css/s/sowafqbmy.css';
import '../../css/p/pfme5vm0v.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="ix2s5bczc wm-k"/><path class="sowafqbmy wm-k"/><path class="pfme5vm0v wm-k"/>`,
		"fallback": "withicons-bauhaus:face-mask",
	});
}

export default Component;
