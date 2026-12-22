import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/x/xn5eo9bqs.css';
import '../../css/e/eodrg078z.css';
import '../../css/f/fg7u51bho.css';
import '../../css/a/aajouvbar.css';
import '../../css/k/kc_abrb8c.css';
import '../../css/m/mba_gac0d.css';
import '../../css/g/gqbu_8gdg.css';
import '../../css/o/ogrif0bih.css';
import '../../css/l/ldl8tmsiz.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="xn5eo9bqs"><path class="eodrg078z"/><path class="fg7u51bho"/><path class="aajouvbar"/><path class="kc_abrb8c"/><path class="mba_gac0d"/><path class="gqbu_8gdg"/><path class="ogrif0bih"/><path class="ldl8tmsiz"/></g>`,
		"fallback": "matita:phone-outgoing",
	});
}

export default Component;
