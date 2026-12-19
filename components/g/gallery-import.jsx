import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/b/br1-_bbeu.css';
import '../../css/a/anbeooe_n.css';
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
		"content": `<g class="hntgybcog"><path class="br1-_bbeu"/><path class="anbeooe_n"/><path class="tqiyn17vz"/><path class="q-igh4bfr"/><path class="ca9gzg5fx"/></g>`,
		"fallback": "fmicon:gallery-import",
	});
}

export default Component;
