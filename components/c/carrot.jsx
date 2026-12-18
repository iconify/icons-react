import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/n/nrj6p8qat.css';
import '../../css/z/zsn6xpb1g.css';
import '../../css/w/wp_1a8teu.css';
import '../../css/d/d_obttb7r.css';
import '../../css/l/lbnheub3j.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="nrj6p8qat"><path class="zsn6xpb1g"/><path class="wp_1a8teu"/><path class="d_obttb7r"/><path class="lbnheub3j"/></g>`,
		"fallback": "kubai-line:carrot",
	});
}

export default Component;
