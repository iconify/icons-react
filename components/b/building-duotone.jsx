import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/t/trk9g7bvj.css';
import '../../css/y/y0y0ccsoe.css';
import '../../css/b/bbny96wvw.css';
import '../../css/r/r1f1s9nql.css';
import '../../css/s/spyz-bhkq.css';
import '../../css/f/fjfkz6bwl.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><path class="trk9g7bvj"/><path class="y0y0ccsoe"/><path class="bbny96wvw"/><path class="r1f1s9nql"/><path class="spyz-bhkq"/><path class="fjfkz6bwl"/></g>`,
		"fallback": "kineticons:building-duotone",
	});
}

export default Component;
