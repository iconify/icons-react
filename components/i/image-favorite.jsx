import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/to-5kdesz.css';
import '../../css/n/n3gdx1bsf.css';
import '../../css/j/jft9l3pbv.css';
import '../../css/h/hebatj4qa.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="to-5kdesz"><path class="n3gdx1bsf"/><path class="jft9l3pbv"/><path class="hebatj4qa"/></g>`,
		"fallback": "biskit:image-favorite",
	});
}

export default Component;
