import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/i/i6elqxbeo.css';
import '../../css/d/dgvvzxb_e.css';
import '../../css/g/g8-sq555y.css';
import '../../css/d/dnlxh_tts.css';

const viewBox = {"width":128,"height":128};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="i6elqxbeo"/><path class="dgvvzxb_e"/><path class="g8-sq555y"/><path class="dnlxh_tts"/>`,
		"fallback": "devicon:longhorn-wordmark",
	});
}

export default Component;
