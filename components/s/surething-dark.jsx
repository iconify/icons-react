import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hmmq5cx4j.css';
import '../../css/h/hjicbe27l.css';
import '../../css/b/bok52nb5x.css';

const viewBox = {"width":762.47,"height":508.31};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<path class="hmmq5cx4j"/><path class="hjicbe27l"/><path class="bok52nb5x"/>`,
		"fallback": "thesvg-color:surething-dark",
	});
}

export default Component;
