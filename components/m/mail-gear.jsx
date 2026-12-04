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
		"content": `<style>.a824gfb4z {
  fill: currentColor;
  d: path("M4.308 6L4 6.885l8.023 5.248q.185-.277.465-.462q.28-.184.62-.248L20 6.885L19.692 6L12 11zm.308 13q-.691 0-1.153-.462T3 17.384V6.616q0-.691.463-1.153T4.615 5h14.77q.69 0 1.152.463T21 6.616v5.188q-.74-.46-1.587-.73q-.846-.27-1.779-.27q-2.603 0-4.457 1.854t-1.854 4.458q0 .492.079.966t.23.918zm12.519 2l-.108-.885q-.473-.105-.89-.32q-.416-.214-.748-.587l-.835.334l-.538-.815l.688-.577q-.166-.517-.166-1.034q0-.518.166-1.035l-.689-.577l.539-.815l.834.334q.314-.373.74-.587q.426-.215.899-.32l.108-.885h1l.107.885q.474.105.9.32q.425.214.739.587l.835-.334l.538.815l-.688.577q.165.517.165 1.035t-.165 1.034l.688.577l-.538.815l-.835-.334q-.333.373-.75.587q-.415.215-.889.32l-.108.885zm2.028-2.357q.626-.626.626-1.527q0-.902-.626-1.528t-1.528-.626t-1.528.626t-.626 1.528q0 .901.626 1.527t1.528.626t1.528-.626");
}
</style><path class="a824gfb4z"/>`,
		"fallback": "material-symbols-light:mail-gear",
	});
}

export default Component;
