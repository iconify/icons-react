import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/z/zjq7qj9jz.css';
import '../../css/r/r3shh-bai.css';
import '../../css/e/ecg6y-6ej.css';
import '../../css/l/l0arr5bwi.css';
import '../../css/x/xek05v02k.css';
import '../../css/c/ca9gzg5fx.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="zjq7qj9jz"/><path class="r3shh-bai"/><path class="ecg6y-6ej"/><path class="l0arr5bwi"/><path class="xek05v02k"/><path class="ca9gzg5fx"/></g>`,
		"fallback": "fmicon:gallery-export-broken",
	});
}

export default Component;
