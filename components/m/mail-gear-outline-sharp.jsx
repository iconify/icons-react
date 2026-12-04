import { Icon } from '@iconify/css-react';
import { createElement } from 'react';

const viewBox = {"width":24,"height":24};

/** @param {{width?: string; height?: string;}} */
function Component({width, height, ...props}) {
	return createElement(Icon, {
		...props,
		width,
		height,
		viewBox,
		"content": `<style>.i5ul14-em {
  fill: currentColor;
  d: path("M4 18v-7.196v.492V6zM19.692 6H4.308L12 11zM3 19V5h18v6.804q-.238-.171-.479-.29q-.24-.12-.521-.218V6.904l-8 5.212l-8-5.212V18h7.398q.037.275.09.516q.054.24.145.484zm14.135 2l-.108-.885q-.473-.105-.89-.32q-.416-.214-.748-.587l-.835.334l-.538-.815l.688-.577q-.166-.517-.166-1.034q0-.518.166-1.035l-.689-.577l.539-.815l.834.334q.314-.373.74-.587q.426-.215.899-.32l.108-.885h1l.107.885q.474.105.9.32q.425.214.739.587l.835-.334l.538.815l-.688.577q.165.517.165 1.035t-.165 1.034l.688.577l-.538.815l-.835-.334q-.333.373-.75.587q-.415.215-.889.32l-.108.885zm2.028-2.357q.626-.626.626-1.527q0-.902-.626-1.528t-1.528-.626t-1.528.626t-.626 1.528q0 .901.626 1.527t1.528.626t1.528-.626");
}
</style><path class="i5ul14-em"/>`,
		"fallback": "material-symbols-light:mail-gear-outline-sharp",
	});
}

export default Component;
