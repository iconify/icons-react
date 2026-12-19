import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/h/hntgybcog.css';
import '../../css/q/qkllh3m2d.css';
import '../../css/n/n52mgrb1s.css';
import '../../css/k/kydkhibtv.css';
import '../../css/s/stsny7bet.css';
import '../../css/f/fpa9jeb_i.css';
import '../../css/a/afz2ldb3z.css';
import '../../css/f/ftl2f_cka.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="hntgybcog"><path class="qkllh3m2d"/><g class="n52mgrb1s"><path class="kydkhibtv"/><path class="stsny7bet"/><path class="fpa9jeb_i"/><path class="afz2ldb3z"/></g><path class="ftl2f_cka"/></g>`,
		"fallback": "fmicon:strongbox-2-twotone",
	});
}

export default Component;
