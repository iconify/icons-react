import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/h/h-o3k4bsv.css';
import '../../css/z/z411_itij.css';
import '../../css/t/t2qg8sbql.css';
import '../../css/z/zjdqqi6cb.css';
import '../../css/u/ur4w2qxuu.css';
import '../../css/m/m6gqrveas.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="h-o3k4bsv"/><path class="z411_itij"/><path class="t2qg8sbql"/><path class="zjdqqi6cb"/><path class="ur4w2qxuu"/><path class="m6gqrveas"/></g>`,
		"fallback": "fmicon:task",
	});
}

export default Component;
