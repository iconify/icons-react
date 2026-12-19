import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/m/m5izxujgs.css';
import '../../css/k/kydkhibtv.css';
import '../../css/s/stsny7bet.css';
import '../../css/f/fpa9jeb_i.css';
import '../../css/a/afz2ldb3z.css';
import '../../css/z/ze3hwto0y.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="m5izxujgs"/><path class="kydkhibtv"/><path class="stsny7bet"/><path class="fpa9jeb_i"/><path class="afz2ldb3z"/><path class="ze3hwto0y"/></g>`,
		"fallback": "fmicon:strongbox-2-broken",
	});
}

export default Component;
