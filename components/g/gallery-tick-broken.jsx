import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjq7qj9jz.css';
import '../../css/t/t6oono52a.css';
import '../../css/e/ecg6y-6ej.css';
import '../../css/k/k8xf0jycx.css';
import '../../css/c/ca9gzg5fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zjq7qj9jz"/><path class="t6oono52a"/><path class="ecg6y-6ej"/><path class="k8xf0jycx"/><path class="ca9gzg5fx"/></g>`,
		"fallback": "fmicon:gallery-tick-broken",
	});
}

export default Component;
