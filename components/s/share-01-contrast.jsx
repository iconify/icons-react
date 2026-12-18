import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/g/g-0j8ob4v.css';
import '../../css/f/fkhxfhbay.css';
import '../../css/k/kk7srez0l.css';
import '../../css/w/wyuhhrbfk.css';
import '../../css/m/mszmwgfnn.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="g-0j8ob4v"><path class="fkhxfhbay"/><path class="kk7srez0l"/><path class="wyuhhrbfk"/></g><path class="mszmwgfnn"/>`,
		"fallback": "pikaicons:share-01-contrast",
	});
}

export default Component;
