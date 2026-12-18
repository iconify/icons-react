import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hzywp2bbn.css';
import '../../css/b/bqlb7gbdn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hzywp2bbn"/><path class="bqlb7gbdn"/>`,
		"fallback": "pikaicons:envelope-contrast",
	});
}

export default Component;
