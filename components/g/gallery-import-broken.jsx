import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjq7qj9jz.css';
import '../../css/x/xe8u3n1zg.css';
import '../../css/e/ecg6y-6ej.css';
import '../../css/t/tqiyn17vz.css';
import '../../css/q/q-igh4bfr.css';
import '../../css/c/ca9gzg5fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zjq7qj9jz"/><path class="xe8u3n1zg"/><path class="ecg6y-6ej"/><path class="tqiyn17vz"/><path class="q-igh4bfr"/><path class="ca9gzg5fx"/></g>`,
		"fallback": "fmicon:gallery-import-broken",
	});
}

export default Component;
