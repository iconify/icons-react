import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/f/ft5dv1b6b.css';
import '../../css/y/ymoeqxkzq.css';
import '../../css/v/v2ko33bap.css';
import '../../css/b/bjt7fm0rp.css';
import '../../css/a/aojze_b3d.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="ft5dv1b6b"><path class="ymoeqxkzq"/><path class="v2ko33bap"/><path class="bjt7fm0rp"/><path class="aojze_b3d"/></g>`,
		"fallback": "kubai-line:radio-tower",
	});
}

export default Component;
