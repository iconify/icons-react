import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/y/y_9_7ab7b.css';
import '../../css/j/japiokbbn.css';
import '../../css/l/lumor0her.css';
import '../../css/t/t5b2k167m.css';
import '../../css/g/gz1q7l7ys.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="y_9_7ab7b"/><path class="japiokbbn"/><circle class="lumor0her wm-a"/><circle class="t5b2k167m wm-a"/><circle class="gz1q7l7ys wm-a"/></g>`,
		"fallback": "withicons:holly-duo",
	});
}

export default Component;
