import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjq7qj9jz.css';
import '../../css/p/purfzcv8s.css';
import '../../css/e/ecg6y-6ej.css';
import '../../css/n/nyaz-lbba.css';
import '../../css/g/g0zx5eecl.css';
import '../../css/c/ca9gzg5fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zjq7qj9jz"/><path class="purfzcv8s"/><path class="ecg6y-6ej"/><path class="nyaz-lbba"/><path class="g0zx5eecl"/><path class="ca9gzg5fx"/></g>`,
		"fallback": "fmicon:gallery-edit-broken",
	});
}

export default Component;
