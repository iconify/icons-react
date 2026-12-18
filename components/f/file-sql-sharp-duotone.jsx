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
		"content": `<style>.cmwbipb7q {
  stroke-width: var(--svg-stroke-width--1-5px, 1.5px);
  d: path("M6.6344 16.668L6.5869 16.533C6.3 15.717 5.5332 15.25 4.6714 15.25C3.6168 15.25 2.755 16.067 2.755 17.117C2.755 19.567 6.5869 17.933 6.5869 20.383C6.5869 21.433 5.7251 22.25 4.6714 22.25C3.8087 22.25 3.0429 21.783 2.755 20.967L2.7072 20.8317M12.002 15.25C13.0602 15.25 13.9181 16.1081 13.9181 17.1667L13.9181 20.3333C13.9181 21.3919 13.0602 22.25 12.002 22.25C10.9438 22.25 10.0859 21.3919 10.0859 20.3333L10.0859 17.1667C10.0859 16.1081 10.9438 15.25 12.002 15.25ZM12.236 19.9456L14.0673 22.4544M17.4178 14.5L17.4178 22.25L22 22.25");
}

.cqtvjc9vb {
  fill: currentColor;
  fill-opacity: var(--svg-fill-opacity--0-4, 0.4);
  d: path("M14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 12L3 12L3 2C3 1.4477 3.4477 1 4 1L14 1Z");
  stroke: none;
}

.gp_8x1bzb {
  fill: none;
  stroke: currentColor;
  stroke-linejoin: round;
  stroke-width: var(--svg-stroke-width--2px, 2px);
}

.qo3g9rbnz {
  fill: currentColor;
  fill-rule: evenodd;
  d: path("M13 1L14 1C14.2652 1 14.5196 1.1054 14.7071 1.2929L20.7071 7.2929C20.8946 7.4804 21 7.7348 21 8L21 9L13 9ZM15 4.4142L15 7L17.5858 7Z");
  stroke: none;
}
</style><g class="gp_8x1bzb"><path class="cqtvjc9vb"/><path clip-rule="evenodd" class="qo3g9rbnz"/><path class="cmwbipb7q"/></g>`,
		"fallback": "keyline-icons:file-sql-sharp-duotone",
	});
}

export default Component;
