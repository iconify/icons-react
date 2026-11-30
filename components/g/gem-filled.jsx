import { Icon } from '@iconify/css-react';
import { createElement } from 'react';
import '../../css/d/dt0cm9dhy.css';
import '../../css/h/hzx698cyi.css';
import '../../css/p/po-3hmb9u.css';
import '../../css/n/nna2c5bft.css';
import '../../css/r/rh0cx8ttw.css';
import '../../css/n/niu5xehyq.css';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<g class="dt0cm9dhy"><mask id="SVGJCXH1bLV" width="72" height="72" x="-24" y="-24" maskUnits="userSpaceOnUse"><rect class="hzx698cyi"/><path class="po-3hmb9u"/><path class="nna2c5bft"/></mask><g mask="url(#SVGJCXH1bLV)"><path class="rh0cx8ttw"/><path class="niu5xehyq"/></g></g>`,
		"fallback": "kineticons:gem-filled",
	});
}

export default Component;
