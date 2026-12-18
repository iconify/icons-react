import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/w/wrfkiabvu.css';
import '../../css/b/bjv0t-08g.css';
import '../../css/f/fsqcumh9l.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="wrfkiabvu"/><circle class="bjv0t-08g"/><path class="fsqcumh9l"/></g>`,
		"fallback": "nodo:folder-music",
	});
}

export default Component;
