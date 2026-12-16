import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/n1lsf0bnc.css';
import '../../css/i/i99sgqbep.css';
import '../../css/k/k4bpijbby.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="n1lsf0bnc"><path class="i99sgqbep"/><path class="k4bpijbby wm-a"/></g>`,
		"fallback": "withicons:flower-2-solid",
	});
}

export default Component;
