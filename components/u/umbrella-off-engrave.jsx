import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/t/tczw_hbsg.css';
import '../../css/m/mmsi4r77x.css';
import '../../css/s/spjd0zbzz.css';
import '../../css/o/ol-kpp5cg.css';
import '../../css/v/v_ol-zbmc.css';
import '../../css/a/aflf6sr1x.css';
import '../../css/d/d2_0c3bwi.css';
import '../../css/q/qr4ochb5c.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="tczw_hbsg"><path class="mmsi4r77x wm-k"/><path class="spjd0zbzz wm-a"/><path class="ol-kpp5cg wm-s"/><path class="v_ol-zbmc wm-shadow"/><path class="aflf6sr1x wm-k"/><path class="d2_0c3bwi wm-a"/><path class="qr4ochb5c wm-s"/></g>`,
		"fallback": "withicons:umbrella-off-engrave",
	});
}

export default Component;
