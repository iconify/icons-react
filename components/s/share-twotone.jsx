import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/u/uuqu98d7d.css';
import '../../css/m/md5f9ebdv.css';
import '../../css/h/hvnhxsopl.css';
import '../../css/r/rptta-i2x.css';
import '../../css/a/a72gx39ss.css';
import '../../css/z/z_-hyzphw.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="uuqu98d7d"/><path class="md5f9ebdv"/><path class="hvnhxsopl"/><path class="rptta-i2x"/><path class="a72gx39ss"/><path class="z_-hyzphw"/></g>`,
		"fallback": "fmicon:share-twotone",
	});
}

export default Component;
